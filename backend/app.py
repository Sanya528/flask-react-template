from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # ✅ add this line

users = []

@app.route("/users", methods=["GET"])
def get_users():
    return jsonify(users)

@app.route("/add-user", methods=["POST"])
def add_user():
    data = request.get_json()
    users.append(data)
    return jsonify({"message": "User added successfully", "users": users}), 201

if __name__ == "__main__":
    app.run(debug=True)
