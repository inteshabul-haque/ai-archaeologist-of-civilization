const express = require("express");

const router = express.Router();

const civilizations =
    require("../data/civilizations.json");

/* GET ALL CIVILIZATIONS */

router.get("/", (req, res) => {

    res.json({
        success: true,
        civilizations,
    });

});

/* GET SINGLE CIVILIZATION */

router.get("/:name", (req, res) => {

    const name =
        req.params.name.toLowerCase();

    const civilization =
        civilizations.find((item) =>
            item.name
                .toLowerCase()
                .includes(name)
        );

    if (!civilization) {

        return res.status(404).json({
            success: false,
            message:
                "Civilization not found",
        });

    }

    res.json({
        success: true,
        civilization,
    });

});

module.exports = router;