from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection

app = Flask(__name__)

CORS(app)


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():

    return jsonify({
        "message": "SkillTrack AI Backend is running"
    })


# =========================================================
# REGISTER
# =========================================================

@app.route("/register", methods=["POST"])
def register():

    try:

        data = request.json

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        education = data.get("education", "")
        target_role = data.get("target_role", "")

        if not name or not email or not password:

            return jsonify({
                "message": "Name, email and password are required"
            }), 400

        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            """
            SELECT id
            FROM users
            WHERE email=%s
            """,
            (email,)
        )

        existing_user = cursor.fetchone()

        if existing_user:

            cursor.close()
            db.close()

            return jsonify({
                "message": "Email already registered"
            }), 400

        cursor.execute(
            """
            INSERT INTO users
            (name, email, password, education, target_role)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (
                name,
                email,
                password,
                education,
                target_role
            )
        )

        db.commit()

        user_id = cursor.lastrowid

        cursor.close()
        db.close()

        return jsonify({
            "message": "Registration successful",
            "user": {
                "id": user_id,
                "name": name,
                "email": email,
                "education": education,
                "target_role": target_role
            }
        }), 201

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# LOGIN
# =========================================================

@app.route("/login", methods=["POST"])
def login():

    try:

        data = request.json

        email = data.get("email")
        password = data.get("password")

        if not email or not password:

            return jsonify({
                "message": "Email and password are required"
            }), 400

        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT
                id,
                name,
                email,
                education,
                target_role
            FROM users
            WHERE email=%s AND password=%s
            """,
            (email, password)
        )

        user = cursor.fetchone()

        cursor.close()
        db.close()

        if not user:

            return jsonify({
                "message": "Invalid email or password"
            }), 401

        return jsonify({
            "message": "Login successful",
            "user": user
        })

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# GET USER
# =========================================================

@app.route("/user/<int:user_id>", methods=["GET"])
def get_user(user_id):

    try:

        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT
                id,
                name,
                email,
                education,
                target_role
            FROM users
            WHERE id=%s
            """,
            (user_id,)
        )

        user = cursor.fetchone()

        cursor.close()
        db.close()

        if not user:

            return jsonify({
                "message": "User not found"
            }), 404

        return jsonify(user)

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# ADD SKILL
# =========================================================

@app.route("/skills", methods=["POST"])
def add_skill():

    try:

        data = request.json

        user_id = data.get("user_id")
        skill_name = data.get("skill_name")
        skill_level = data.get("skill_level")

        if not user_id or not skill_name or not skill_level:

            return jsonify({
                "message": "All skill fields are required"
            }), 400

        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            """
            INSERT INTO skills
            (user_id, skill_name, skill_level)
            VALUES (%s, %s, %s)
            """,
            (
                user_id,
                skill_name,
                skill_level
            )
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "message": "Skill added successfully"
        }), 201

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# GET SKILLS
# =========================================================

@app.route("/skills/<int:user_id>", methods=["GET"])
def get_skills(user_id):

    try:

        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM skills
            WHERE user_id=%s
            ORDER BY id DESC
            """,
            (user_id,)
        )

        skills = cursor.fetchall()

        cursor.close()
        db.close()

        return jsonify(skills)

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# DELETE SKILL
# =========================================================

@app.route("/skills/<int:skill_id>", methods=["DELETE"])
def delete_skill(skill_id):

    try:

        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            """
            DELETE FROM skills
            WHERE id=%s
            """,
            (skill_id,)
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "message": "Skill deleted successfully"
        })

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# SKILL GAP ANALYZER
# =========================================================

@app.route(
    "/skill-gap/<int:user_id>/<path:role>",
    methods=["GET"]
)
def skill_gap(user_id, role):

    try:

        db = get_connection()
        cursor = db.cursor(dictionary=True)

        # Required skills

        cursor.execute(
            """
            SELECT skill_name, required_level
            FROM role_skills
            WHERE role_name=%s
            """,
            (role,)
        )

        required_skills = cursor.fetchall()


        # User skills

        cursor.execute(
            """
            SELECT skill_name, skill_level
            FROM skills
            WHERE user_id=%s
            """,
            (user_id,)
        )

        user_skills = cursor.fetchall()

        cursor.close()
        db.close()


        user_skill_dict = {
            skill["skill_name"].lower().strip():
            skill["skill_level"]
            for skill in user_skills
        }


        level_value = {
            "Beginner": 1,
            "Intermediate": 2,
            "Advanced": 3
        }


        result = []

        total_score = 0


        for required in required_skills:

            skill_name = required["skill_name"]

            required_level = required["required_level"]

            user_level = user_skill_dict.get(
                skill_name.lower().strip(),
                "Not Added"
            )


            required_value = level_value.get(
                required_level,
                1
            )


            if user_level == "Not Added":

                user_value = 0

                status = "Missing"


            else:

                user_value = level_value.get(
                    user_level,
                    0
                )

                if user_value >= required_value:

                    status = "Ready"

                else:

                    status = "Improve"


            score = min(
                user_value / required_value,
                1
            )


            total_score += score


            result.append({
                "skill": skill_name,
                "required": required_level,
                "your_level": user_level,
                "status": status
            })


        if required_skills:

            readiness = round(
                total_score /
                len(required_skills)
                * 100
            )

        else:

            readiness = 0


        return jsonify({
            "role": role,
            "readiness": readiness,
            "skills": result
        })


    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# ADD JOB
# =========================================================

@app.route("/jobs", methods=["POST"])
def add_job():

    try:

        data = request.json

        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            """
            INSERT INTO jobs
            (
                user_id,
                company,
                role,
                applied_date,
                status,
                interview_date,
                salary,
                job_link
            )
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
            """,
            (
                data["user_id"],
                data["company"],
                data["role"],
                data["applied_date"],
                data["status"],
                data.get("interview_date"),
                data.get("salary"),
                data.get("job_link")
            )
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "message": "Job added successfully"
        }), 201

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# GET JOBS
# =========================================================

@app.route("/jobs/<int:user_id>", methods=["GET"])
def get_jobs(user_id):

    try:

        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM jobs
            WHERE user_id=%s
            ORDER BY id DESC
            """,
            (user_id,)
        )

        jobs = cursor.fetchall()

        cursor.close()
        db.close()

        return jsonify(jobs)

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# DELETE JOB
# =========================================================

@app.route("/jobs/<int:job_id>", methods=["DELETE"])
def delete_job(job_id):

    try:

        db = get_connection()
        cursor = db.cursor()

        cursor.execute(
            """
            DELETE FROM jobs
            WHERE id=%s
            """,
            (job_id,)
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "message": "Job deleted successfully"
        })

    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# GET DASHBOARD STATISTICS
# =========================================================

@app.route("/dashboard/<int:user_id>", methods=["GET"])
def dashboard(user_id):

    try:

        db = get_connection()
        cursor = db.cursor()

        # Skills

        cursor.execute(
            """
            SELECT COUNT(*)
            FROM skills
            WHERE user_id=%s
            """,
            (user_id,)
        )

        skill_count = cursor.fetchone()[0]


        # Jobs

        cursor.execute(
            """
            SELECT COUNT(*)
            FROM jobs
            WHERE user_id=%s
            """,
            (user_id,)
        )

        job_count = cursor.fetchone()[0]


        # Interviews

        cursor.execute(
            """
            SELECT COUNT(*)
            FROM jobs
            WHERE user_id=%s
            AND interview_date IS NOT NULL
            """,
            (user_id,)
        )

        interview_count = cursor.fetchone()[0]


        # Selected jobs

        cursor.execute(
            """
            SELECT COUNT(*)
            FROM jobs
            WHERE user_id=%s
            AND LOWER(status)='selected'
            """,
            (user_id,)
        )

        selected_count = cursor.fetchone()[0]


        cursor.close()
        db.close()


        return jsonify({

            "skills": skill_count,

            "jobs": job_count,

            "interviews": interview_count,

            "selected": selected_count

        })


    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# ROADMAP
# =========================================================

@app.route(
    "/roadmap/<int:user_id>/<path:role>",
    methods=["GET"]
)
def roadmap(user_id, role):

    try:

        db = get_connection()
        cursor = db.cursor(dictionary=True)


        # Required skills

        cursor.execute(
            """
            SELECT skill_name
            FROM role_skills
            WHERE role_name=%s
            """,
            (role,)
        )

        required = cursor.fetchall()


        # User skills

        cursor.execute(
            """
            SELECT skill_name
            FROM skills
            WHERE user_id=%s
            """,
            (user_id,)
        )

        user_skills = cursor.fetchall()


        user_skill_names = {
            item["skill_name"].lower()
            for item in user_skills
        }


        missing = []


        for item in required:

            if item["skill_name"].lower() not in user_skill_names:

                missing.append(item["skill_name"])


        # Create roadmap

        roadmap_data = []

        week = 1


        for skill in missing:

            roadmap_data.append({

                "week": week,

                "topic": skill,

                "status": (
                    "Start Here"
                    if week == 1
                    else "Upcoming"
                )

            })

            week += 1


        # If nothing missing

        if not roadmap_data:

            roadmap_data.append({

                "week": 1,

                "topic": "Build a real-world project",

                "status": "Recommended"

            })


        cursor.close()
        db.close()


        return jsonify({

            "role": role,

            "roadmap": roadmap_data

        })


    except Exception as e:

        return jsonify({
            "message": str(e)
        }), 500


# =========================================================
# RUN SERVER
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )