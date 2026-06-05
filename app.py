from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql

app = Flask(__name__)
CORS(app)

def get_app_connection():
    return pymysql.connect(
        host = "localhost",
        user = "root",
        password="",
        database="movieapp1",
        cursorclass=pymysql.cursors.DictCursor
    )

@app.route("/movies", methods=["GET"])
def get_movies():
    db = get_app_connection()
    cursor = db.cursor()

    cursor.execute("SELECT * FROM movies ORDER BY id DESC")
    movies = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(movies)

@app.route("/movies", methods=["POST"])
def add_movie():
    data = request.json

    title = data.get("title")
    genre = data.get("genre")
    year = data.get("year")

    if not title or not genre or not year:
        return jsonify({"message": "Ploteso te gjitha fushat"}),400
    
    db = get_app_connection()
    cursor = db.cursor()

    sql = "INSERT INTO movies (title, genre, year, watched) VALUES (%s, %s, %s, %s)"
    values = (title, genre, year, 0)

    cursor.execute(sql, values)
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message":"Filmi u shtua me sukses"})

@app.route("/movies/<int:id>", methods=["PUT"])
def update_movie(id):
    data = request.json

    title = data.get("title")
    genre = data.get("genre")
    year = data.get("year")

    db = get_app_connection()
    cursor = db.cursor()

    sql = "UPDATE movies SET title=%s, genre=%s, year=%s WHERE id=%s"
    values = (title, genre, year, id)

    cursor.execute(sql, values)
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message": "Filmi u perditsua me sukses"})

@app.route("/movies/<int:id>", methods=["DELETE"])
def delete_movie(id):

    db = get_app_connection()
    cursor = db.cursor()

    sql = "DELETE FROM movies WHERE id=%s"
    values = (id,)

    cursor.execute(sql, values)
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message": "Filmi u fshi me sukses"})

@app.route("/movies/<int:id>/watched", methods=["PUT"])
def toggle_watched(id):
    db = get_app_connection()
    cursor = db.cursor()

    cursor.execute("SELECT watched FROM movies WHERE id=%s", (id,))
    movie = cursor.fetchone()

    if not movie:
        cursor.close()
        db.close()
        return jsonify({"message":"Filmi nuk ekziston"}),404
    
    new_status = 0 if movie["watched"] == 1 else 1

    cursor.execute("UPDATE movies SET watched=%s WHERE id=%s", (new_status,id))
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message":"Statusi u ndryshua me sukses"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port = 5000, debug=True)

    


