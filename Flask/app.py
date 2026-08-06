import os
from flask import Flask, request
from flask_cors import CORS
from supabase import create_client, Client

app = Flask(__name__)
CORS(app)      #so flask can talk to react

# Supabase client
SUPABASE_URL = os.getenv("SUPABASE_URL")                  #setting flask up to talk to supabase
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# GET all
@app.route("/Dishes", methods=["GET"])
def get_items():                                             #reads id from table in supabase to get data
    response = supabase.table("Dishes").select("*").execute()
    return response.data

# GET one
@app.route("/Dishes/<id>", methods=["GET"])
def get_item(id):                                                     #fetches data from table in supabase
    response = supabase.table("Dishes").select("*").eq("id", id).execute()
    return response.data

# POST create
@app.route("/Dishes", methods=["POST"])
def create_item():                                       #creates a brand new row in supabase
    body = request.json
    response = supabase.table("Dishes").insert(body).execute()
    return response.data
# PUT update
@app.route("/Dishes/<id>", methods=["PUT"])
def update_item(id):                                              #json body from request updates row in supabase table and returns updated data
    body = request.json
    response = supabase.table("Dishes").update(body).eq("id", id).execute()
    return response.data

# DELETE
@app.route("/Dishes/<id>", methods=["DELETE"])
def delete_item(id):                                             #removes rows from supabase
    response = supabase.table("Dishes").delete().eq("id", id).execute()
    return response.data

   




