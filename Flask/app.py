import os
import json
from flask import Flask, request, Response
from flask_cors import CORS
from supabase import create_client, Client

app = Flask(__name__)
CORS(app)

# Supabase client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# GET route
@app.route("/Dishes", methods=["GET"])
def get_item():
    response = supabase.table("Dishes").select("*").execute()
    data = response.data

    return Response(
        json.dumps(data),
        mimetype="application/json"
    )

# POST route
@app.route("/Dishes", methods=["POST"])
def create_item():
    body = request.json
    name = body.get("name")

    response = supabase.table("Dishes").insert({"name": name}).execute()
    data = response.data

    return Response(
        json.dumps(data),
        mimetype="application/json"
    )

# RUN
if __name__ == "__main__":
    app.run(debug=True)



