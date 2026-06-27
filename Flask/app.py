from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow React to talk to Flask

@app.route("/api/message", methods=["GET"])
def get_message():
    return jsonify({"message": "Hello from Flask!"})

@app.route("/api/submit", methods=["POST"])
def submit_data():
    data = request.json
    name = data.get("name", "")
    return jsonify({"response": f"Nice to meet you, {name}!"})

if __name__ == "__main__":
    app.run(debug=True)
