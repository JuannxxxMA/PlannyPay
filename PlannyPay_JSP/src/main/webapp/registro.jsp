<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>PlannyPay - Registrar Movimiento</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f9; padding: 40px; margin: 0; }
        .card { background: #ffffff; padding: 25px; border-radius: 8px; max-width: 420px; margin: auto; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        h2 { color: #2c3e50; margin-top: 0; }
        p.subtitle { color: #7f8c8d; font-size: 0.9em; margin-bottom: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: 600; color: #333; }
        input, select { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
        .btn-post { background-color: #28a745; color: white; border: none; padding: 12px; width: 100%; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1em; }
        .btn-post:hover { background-color: #218838; }
        .btn-get { background-color: #007bff; color: white; border: none; padding: 10px; width: 100%; border-radius: 4px; font-weight: bold; cursor: pointer; margin-top: 10px; font-size: 0.9em; }
        .btn-get:hover { background-color: #0069d9; }
        hr { border: 0; height: 1px; background: #e0e0e0; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="card">
        <h2>PlannyPay Web (JSP)</h2>
        <p class="subtitle">Módulo de Gestión de Ingresos y Gastos</p>
        <hr>
        <form action="TransaccionServlet" method="POST">
            <div class="form-group">
                <label for="descripcion">Descripción del Movimiento:</label>
                <input type="text" id="descripcion" name="descripcion" placeholder="Ej: Sueldo, Supermercado" required>
            </div>
            <div class="form-group">
                <label for="monto">Monto ($):</label>
                <input type="number" id="monto" name="monto" step="0.01" placeholder="0.00" required>
            </div>
            <div class="form-group">
                <label for="tipo">Tipo de Operación:</label>
                <select id="tipo" name="tipo">
                    <option value="Ingreso">Ingreso (+)</option>
                    <option value="Gasto">Gasto (-)</option>
                </select>
            </div>
            <button type="submit" class="btn-post">Registrar Transacción (POST)</button>
        </form>
        <hr>
        <form action="TransaccionServlet" method="GET">
            <button type="submit" class="btn-get">Consultar Estado del Sistema (GET)</button>
        </form>
    </div>
</body>
</html>