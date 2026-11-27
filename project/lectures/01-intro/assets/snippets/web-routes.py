@@ 54
@app.route("/api/secret", methods=["GET", "POST"])
def secret() -> Response:
    if request.method == "GET":
        abort(405)
    if request.headers.get("X-Audit-Token") != "lighthouse":
        return Response(
            '{"error": "нужен заголовок X-Audit-Token (см. памятку аудитора)"}\n',
            status=403,
            mimetype="application/json",
        )
    return Response(f'{{"flag": "{flag(3)}"}}\n', mimetype="application/json")
@@ 67
@app.route("/hello")
def hello() -> str:
    name = request.args.get("name") or "гость"
    page = (
        '{% extends "base.html" %}{% block content %}\n'
        f'    <p class="greeting">Здравствуйте, {name}!</p>\n'
        '    <p><a href="/">← На главную</a></p>\n'
        "{% endblock %}"
    )
    return render_template_string(page)
