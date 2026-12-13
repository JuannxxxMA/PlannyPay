function actualizarModalAnalitico({
    movimientos,
    categorias,
    selectorModal,
    idsSegmentos,
    idsPorcentajes
}) {
    const [cat1, cat2, cat3] = categorias;
    const totales = {
        [cat1]: 0,
        [cat2]: 0,
        [cat3]: 0
    };

    movimientos.forEach((item) => {
        if (item.categoria === cat1) totales[cat1] += item.monto;
        else if (item.categoria === cat2) totales[cat2] += item.monto;
        else totales[cat3] += item.monto;
    });

    const totalGeneral = totales[cat1] + totales[cat2] + totales[cat3];

    const pct1 = totalGeneral > 0 ? Math.round((totales[cat1] / totalGeneral) * 100) : 0;
    const pct2 = totalGeneral > 0 ? Math.round((totales[cat2] / totalGeneral) * 100) : 0;
    const pct3 = totalGeneral > 0 ? Math.max(0, 100 - pct1 - pct2) : 0;

    const porcentajes = [pct1, pct2, pct3];

    idsSegmentos.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.style.width = `${porcentajes[i]}%`;
    });

    idsPorcentajes.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.textContent = `${porcentajes[i]}%`;
    });

    const h2 = document.querySelector(`${selectorModal} .resumen-verde-card h2`);
    if (h2) {
        h2.textContent = "$" + totalGeneral.toLocaleString("es-CO");
    }
}

actualizarModalAnalitico({
    movimientos: [
        { categoria: "salario", monto: 2450000 },
        { categoria: "freelance", monto: 400000 },
        { categoria: "otros", monto: 150000 }
    ],
    categorias: ["salario", "freelance", "otros"],
    selectorModal: "#modal-ingresos",
    idsSegmentos: ["seg-ing-1", "seg-ing-2", "seg-ing-3"],
    idsPorcentajes: ["pct-ing-1", "pct-ing-2", "pct-ing-3"]
});

actualizarModalAnalitico({
    movimientos: [
        { categoria: "esenciales", monto: 560000 },
        { categoria: "transporte", monto: 160000 },
        { categoria: "otros", monto: 80000 }
    ],
    categorias: ["esenciales", "transporte", "otros"],
    selectorModal: "#modal-gastos",
    idsSegmentos: ["seg-gas-1", "seg-gas-2", "seg-gas-3"],
    idsPorcentajes: ["pct-gas-1", "pct-gas-2", "pct-gas-3"]
});

actualizarModalAnalitico({
    movimientos: [
        { categoria: "fondo", monto: 840000 },
        { categoria: "meta-corta", monto: 240000 },
        { categoria: "reserva", monto: 120000 }
    ],
    categorias: ["fondo", "meta-corta", "reserva"],
    selectorModal: "#modal-ahorros",
    idsSegmentos: ["seg-aho-1", "seg-aho-2", "seg-aho-3"],
    idsPorcentajes: ["pct-aho-1", "pct-aho-2", "pct-aho-3"]
});
