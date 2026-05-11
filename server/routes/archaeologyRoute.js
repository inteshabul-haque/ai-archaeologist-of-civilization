const express = require("express");

const router = express.Router();

const {
    generateHistoryReport,
} = require("../services/openaiService");

router.post("/", async (req, res) => {

    try {

        const { topic } = req.body;

        if (!topic) {

            return res.status(400).json({
                error: "Topic is required",
            });

        }

        const report =
            await generateHistoryReport(topic);

        res.json({
            success: true,
            report,
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: "Failed to generate archaeology report",
        });

    }

});

module.exports = router;