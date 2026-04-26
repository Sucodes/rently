from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model_class=Base)

class User(db.Model):
    user_id = db.Column(db.Integer(), primary_key=True)
    name = db.Column(db.String(), nullable=False)
    email = db.Column(db.String(), unique=True, nullable=False)
    password = db.Column(db.String(), nullable=False)
    role = db.Column(db.String(), nullable=False)

    def to_dict(self):
        return {
            "user_id": self.user_id,
            "name": self.name,
            "email": self.email,
            "role": self.role,
            "password": self.password
        }

class Property(db.Model):
    property_id = db.Column(db.Integer(), primary_key=True)
    title = db.Column(db.String(), nullable=False)
    description = db.Column(db.String(), nullable=False)
    location = db.Column(db.String(), nullable=False)
    county = db.Column(db.String(), nullable=False)
    address = db.Column(db.String(), nullable=True)
    postcode = db.Column(db.String(), nullable=True)
    landlord_id = db.Column(db.Integer(), db.ForeignKey("user.user_id"), nullable=True)
    price = db.Column(db.Float(), nullable=False)
    booked = db.Column(db.Boolean(), default=False)
    image = db.Column(db.String(), nullable=False)
    availability = db.Column(db.Boolean(), default=True)
    property_type = db.Column(db.String(), nullable=False)
    source = db.Column(db.String(), default="internal")
    contact_name = db.Column(db.String(), nullable=True)
    verification_status = db.Column(db.String(), default="unverified")

    def to_dict(self):
        return {
            "property_id": self.property_id,
            "title": self.title,
            "description": self.description,
            "location": self.location,
            "landlord_id": self.landlord_id,
            "price": self.price,
            "booked": self.booked,
            "image": self.image,
            "availability": self.availability,
            "property_type": self.property_type,
            "county": self.county,
            "address": self.address,
            "postcode": self.postcode,
            "source": self.source,
            "contact_name": self.contact_name,
            "verification_status": self.verification_status,
        }

class Booking(db.Model):
    booking_id = db.Column(db.Integer(), primary_key=True)
    property_id = db.Column(db.Integer(), db.ForeignKey("property.property_id"))
    user_id = db.Column(db.Integer(), db.ForeignKey("user.user_id"))
    status = db.Column(db.String(), nullable=False)
    booking_date = db.Column(db.DateTime)

    def to_dict(self):
        return {
            "property_id": self.property_id,
            "booking_id": self.booking_id,
            "user_id": self.user_id,
            "status": self.status,
            "booking_date": self.booking_date,
        }

class Payment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    booking_id = db.Column(db.Integer, db.ForeignKey("booking.booking_id"), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default="pending")
    payment_date = db.Column(db.DateTime)

    def to_dict(self):
        return {
            "id": self.id,
            "booking_id": self.booking_id,
            "amount": self.amount,
            "status": self.status,
            "payment_date": self.payment_date,
        }
