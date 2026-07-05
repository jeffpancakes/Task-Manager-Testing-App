export default function simulatedErrorMiddleware(req, res, next) {
    const errorChance = 0; // Šance na simulovanou chybu, může se upravit podle potřeby (např. 0.1 pro 10% šanci na chybu)
    const shouldFail = Math.random() < errorChance;

    if (shouldFail) {
        return res.status(500).json({
            message: 'Simulovaná chyba serveru. Zkuste akci zopakovat.',
        });
    }

    next();
}