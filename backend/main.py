import random
import requests
import os
import stripe
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from models import db, Property, User, Booking, Payment

load_dotenv()
image_list = ["https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://plus.unsplash.com/premium_photo-1676823547752-1d24e8597047?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1602774895672-b553538bceb9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1605473203669-00e028079fc3?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"]

def create_app(config=None):
    app = Flask(__name__)
    bcrypt = Bcrypt(app)
    stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

    CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "https://rently-eibq.onrender.com"]}})

    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///project.db"
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")
    db.init_app(app)
    jwt = JWTManager(app)

    if config:
        app.config.update(config)

    with app.app_context():
        db.create_all()

    url = "https://failteireland.azure-api.net/opendata-api/v2/accommodation"

    @app.route("/api/accommodation", methods=["GET"])
    def get_accommodation():
        headers = {
            "Cache-Control": "no-cache"
        }

        try:
            response = requests.get(url, headers=headers)

            if response.status_code == 200:
                accommodations = response.json()
                items = accommodations.get("value", [])

                for item in items:
                    address = item.get("address")
                    contactPoint = item.get("contactPoint")

                    listing = {
                        "property_id": item.get("id"),
                        "title": item.get("name"),
                        "description": item.get("additionalType"),
                        "location": address.get("addressLocality"),
                        "county": address.get("addressRegion"),
                        "address": address.get("streetAddress"),
                        "postcode": address.get("postalCode"),
                        "price": random.randint(500, 5000),
                        "property_type": item.get("additionalType"),
                        "source": "Fáilte Ireland",
                        "image": random.choice(image_list),
                        "booked": False,
                        "availability": True,
                        "landlord_id": None,
                        "contact_name": contactPoint[0].get("name"),
                        "verification_status": random.choice(["verified", "unverified"]),
                    }
                    
                    if Property.query.filter_by(title=listing["title"], source="Fáilte Ireland").first():
                        continue

                    new_listings = Property(
                        title=listing["title"],
                        description=listing["description"],
                        location=listing["location"],
                        county=listing["county"],
                        address=listing["address"],
                        postcode=listing["postcode"],
                        price=listing["price"],
                        property_type=listing["property_type"],
                        source=listing["source"],
                        image=listing["image"],
                        booked=listing["booked"],
                        availability=listing["availability"],
                        landlord_id=listing["landlord_id"],
                        contact_name=listing["contact_name"],
                        verification_status=listing["verification_status"]
                    )
                    db.session.add(new_listings)
                db.session.commit()
                listings = Property.query.all()
                return jsonify([listing.to_dict() for listing in listings]), 201
            else:
                print('Error:', response.status_code, response.text)
                return jsonify({"error": "Failed to contact accommodation API", "details": response.text}), response.status_code
        except requests.exceptions.RequestException as e:
            print("Error:", e)
            return jsonify({"error": "Failed to contact API"}), 500
    
    @app.route("/api/properties", methods=["GET"])
    @jwt_required()
    def get_all_properties():
        county = request.args.get("county")
        property_type = request.args.get("property_type")
        source = request.args.get("source")
        minimum_price = request.args.get("minimum_price")
        maximum_price = request.args.get("maximum_price")
        my_listings = request.args.get("my_listings")

        query = Property.query

        if my_listings == "true":
            query = query.filter(Property.landlord_id == int(get_jwt_identity()))

        if county:
            query = query.filter(Property.county == county)

        if property_type:
            query = query.filter(Property.property_type == property_type)

        if source:
            query = query.filter(Property.source == source)

        if minimum_price:
            query = query.filter(Property.price >= float(minimum_price))

        if maximum_price:
            query = query.filter(Property.price <= float(maximum_price))

        properties = query.all()
        return jsonify([property.to_dict() for property in properties]), 200

    @app.route("/api/properties/<int:property_id>", methods=["GET"])
    @jwt_required()
    def get_property(property_id):
        property = Property.query.get(property_id)
        if property is not None:
            return jsonify(property.to_dict()), 200
        else:
            return jsonify({"error": "Property not found"}), 404

    @app.route("/api/properties", methods=["POST"])
    @jwt_required()
    def add_property():
        data = request.get_json()

        required_fields = ["title", "description", "location", "county", "address", "postcode", "price", "property_type"]

        missing = []
        for field in required_fields:
            if field not in data:
                missing.append(field)

        if missing:
            return jsonify({"error": "Missing fields", "missing": missing}), 400

        new_property = Property(
            title=data["title"],
            description=data["description"],
            location=data["location"],
            county=data["county"],
            address=data["address"],
            postcode=data["postcode"],
            price=data["price"],
            property_type=data["property_type"],
            image=data.get("image") or random.choice(image_list),
            landlord_id=int(get_jwt_identity()),
            availability=True,
            booked=False,
            source="internal",
            verification_status="verified"    
        )
        db.session.add(new_property)
        db.session.commit()
        return jsonify(new_property.to_dict()), 201

    @app.route("/api/properties/<int:property_id>", methods=["PUT"])
    @jwt_required()
    def update_property(property_id):
            data = request.get_json()
            property = Property.query.get(property_id)

            if property:
                if property.source == "Fáilte Ireland":
                    return jsonify({"error": "You are not allowed to edit this property"}), 403

                if property.landlord_id != int(get_jwt_identity()):
                    return jsonify({"error": "You are not allowed to edit this property"}), 403

                property.availability = data.get("availability", property.availability)
                property.booked = data.get("booked", property.booked)
                property.verification_status = data.get("verification_status", property.verification_status)
                property.price = data.get("price", property.price)
                property.image = data.get("image", property.image)
                db.session.commit()
                return jsonify(property.to_dict()), 200
            else:
                return jsonify({"error": "Property not found"}), 404

    @app.route("/api/properties/<int:property_id>", methods=["DELETE"])
    @jwt_required()
    def delete_property(property_id):
        property = Property.query.get(property_id)

        if property:
            if property.source == "Fáilte Ireland":
                return jsonify({"error": "You are not allowed to delete this property"}), 403

            if property.landlord_id != int(get_jwt_identity()):
                return jsonify({"error": "You are not allowed to delete this property"}), 403

            db.session.delete(property)
            db.session.commit()
            return jsonify({"message": "Property deleted successfully"}), 200
        else:
            return jsonify({"error": "Property not found"}), 404

    @app.route("/api/register", methods=["POST"])
    def register():
        data = request.get_json()
        check_existing_user = User.query.filter_by(email=data.get("email")).first()

        if check_existing_user is not None:
            return jsonify({"error": "Email already exists"}), 400

        new_user = User(
            name=data.get("name"),
            email=data.get("email"),
            password=bcrypt.generate_password_hash(data.get("password")).decode("utf-8"),
            role=data.get("role")
        )
        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "User has been registered successfully",
            "user": new_user.to_dict()
        }), 201

    @app.route("/api/login", methods=["POST"])
    def login():
        data = request.get_json()
        user = User.query.filter_by(email=data.get("email")).first()

        if user is None:
            return jsonify({"error": "Invalid email"}), 401

        if not bcrypt.check_password_hash(user.password, data.get("password")):
            return jsonify({"error": "Invalid email or password"}), 401
     
        access_token = create_access_token(identity=str(user.user_id))
        return jsonify({
            "message": "Login successful",
            "user": user.to_dict(),
            "access_token": access_token
        }), 200

    @app.route("/api/logout", methods=["POST"])
    @jwt_required()
    def logout():
        return jsonify({"message": "Logout successful"}), 200

    @app.route("/api/bookings", methods=["POST"])
    @jwt_required()
    def create_booking():
        data = request.get_json()
        property = Property.query.get(data.get("property_id"))

        if property:
            if property.booked is True:
                return jsonify({"error": "Property has already been booked"}), 400
            
            new_booking = Booking(
                property_id=data.get("property_id"),
                user_id=int(get_jwt_identity()),
                status="pending"
            )

            property.booked = True
            property.availability = False

            db.session.add(new_booking)
            db.session.commit()
            return jsonify(new_booking.to_dict()), 201
        else:
            return jsonify({"error": "Property not found"}), 404
    
    @app.route("/api/bookings", methods=["GET"])
    @jwt_required()
    def get_bookings():
        bookings = Booking.query.filter_by(user_id=int(get_jwt_identity())).all()
        return jsonify([booking.to_dict() for booking in bookings]), 200

    @app.route("/api/bookings/<int:booking_id>", methods=["PUT"])
    @jwt_required()
    def update_booking(booking_id):
        data = request.get_json()
        booking = Booking.query.get(booking_id)

        if booking:
            if booking.user_id != int(get_jwt_identity()):
                return jsonify({"error": "You are not allowed to update this booking"}), 403

            booking.status = data.get("status", booking.status)
            db.session.commit()
            return jsonify(booking.to_dict()), 200
        else:
            return jsonify({"error": "Booking not found"}), 404
    
    @app.route("/api/payments/create-intent", methods=["POST"])
    @jwt_required()
    def create_payment_intent():
        data = request.get_json()
        booking_id = data.get("booking_id")

        booking = Booking.query.get(booking_id)

        if booking is None:
            return jsonify({"error": "Booking not found"}), 404

        if booking.user_id != int(get_jwt_identity()):
            return jsonify({"error": "You are not allowed to pay for this booking"}), 403

        existing_payment = Payment.query.filter_by(booking_id=booking_id).first()

        if existing_payment:
            return jsonify({"error": "Payment already exists for this booking"}), 400

        property_item = Property.query.get(booking.property_id)

        if property_item is None:
            return jsonify({"error": "Property not found"}), 404

        try:
            intent = stripe.PaymentIntent.create(
                amount=int(float(property_item.price) * 100),
                currency="eur",
                automatic_payment_methods={"enabled": True},
                metadata={
                    "booking_id": str(booking.booking_id),
                    "user_id": str(booking.user_id),
                    "property_id": str(property_item.property_id)
                }
            )

            return jsonify({
                "client_secret": intent.client_secret,
                "payment_intent_id": intent.id,
                "amount": property_item.price
            }), 200

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @app.route("/api/payments/confirm", methods=["POST"])
    @jwt_required()
    def confirm_payment():
        data = request.get_json()
        booking_id = data.get("booking_id")
        payment_intent_id = data.get("payment_intent_id")

        booking = Booking.query.get(booking_id)

        if booking is None:
            return jsonify({"error": "Booking not found"}), 404

        if booking.user_id != int(get_jwt_identity()):
            return jsonify({"error": "You are not allowed to confirm this payment"}), 403

        existing_payment = Payment.query.filter_by(booking_id=booking_id).first()

        if existing_payment:
            return jsonify({"error": "Payment already exists for this booking"}), 400

        try:
            intent = stripe.PaymentIntent.retrieve(payment_intent_id)

            if intent.status != "succeeded":
                return jsonify({"error": "Payment has not been completed"}), 400

            new_payment = Payment(
                booking_id=booking_id,
                amount=intent.amount_received / 100,
                status="paid"
            )

            booking.status = "confirmed"

            db.session.add(new_payment)
            db.session.commit()

            return jsonify(new_payment.to_dict()), 201

        except Exception as e:
            return jsonify({"error": str(e)}), 500
     
    return app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)