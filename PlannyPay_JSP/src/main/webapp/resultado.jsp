<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>PlannyPay - Resultado de Operación</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f9; padding: 40px; margin: 0; }
        .card { background: #ffffff; padding: 25px; border-radius: 8px; max-width: 450px; margin: auto; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        h2 { color: #2c3e50; margin-top: 0; }
        .badge { display: inline-block; padding: 5px 10px; border-radius: 4px; color: white; font-weight: bold; font-size: 0.85em; }
        .badge-post { background-color: #28a745; }
        .badge-get { background-color: #007bff; }
        .data-box { background: #f8f9fa; border-left: 4px solid #28a745; padding: 15px; margin-top: 15px; border-radius: 0 4px 4px 0; }
        .data-box h4 { margin-top: 0; color: #333; }
        a { text-decoration: none; color: #007bff; font-weight: bold; display: inline-block; margin-top: 20px; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="card">
        <h2>Confirmación de Operación</h2>
        <p>Método HTTP utilizado: 
            <span class="badge <%= "POST".equals(request.getAttribute("tipoPeticion")) ? "badge-post" : "badge-get" %>">
                <%= request.getAttribute("tipoPeticion") %>
            </span>
        </p>
        <p style="color: #555; line-height: 1.5;"><%= request.getAttribute("mensajeStatus") %></p>
        <% if ("POST".equals(request.getAttribute("tipoPeticion"))) { %>
            <div class="data-box">
                <h4>Detalles de la Transacción Registrada:</h4>
                <p><strong>Descripción:</strong> <%= request.getAttribute("descripcion") %></p>
                <p><strong>Monto:</strong> $<%= request.getAttribute("monto") %></p>
                <p><strong>Tipo de Movimiento:</strong> <%= request.getAttribute("tipo") %></p>
            </div>
        <% } %>
        <a href="registro.jsp">← Volver al Formulario</a>
    </div>
</body>
</html>