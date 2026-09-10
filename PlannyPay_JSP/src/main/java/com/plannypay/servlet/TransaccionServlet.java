package com.plannypay.servlet;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/TransaccionServlet")
public class TransaccionServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    public TransaccionServlet() {
        super();
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        request.setAttribute("mensajeStatus", "Consulta ejecutada exitosamente mediante el método HTTP GET.");
        request.setAttribute("tipoPeticion", "GET");
        request.getRequestDispatcher("resultado.jsp").forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        String descripcion = request.getParameter("descripcion");
        String monto = request.getParameter("monto");
        String tipo = request.getParameter("tipo");

        request.setAttribute("descripcion", descripcion);
        request.setAttribute("monto", monto);
        request.setAttribute("tipo", tipo);
        request.setAttribute("mensajeStatus", "Transacción registrada exitosamente en PlannyPay mediante el método HTTP POST.");
        request.setAttribute("tipoPeticion", "POST");

        request.getRequestDispatcher("resultado.jsp").forward(request, response);
    }
}