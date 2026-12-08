
import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
    // Obtém o token enviado na requisição
    const authHeader = req.headers.authorization;

    // Verifica se o token foi informado
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Acesso não autorizado. Token não informado."
        });
    }

    // Extrai o token do cabeçalho
    const token = authHeader.split(" ")[1];

    try {
        // Verifica se o token é válido
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Disponibiliza os dados do usuário para a requisição
        req.user = decoded;

        // Permite continuar para a próxima etapa
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}

export default authMiddleware;
