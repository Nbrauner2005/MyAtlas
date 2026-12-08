
import jwt from 'jsonwebtoken';

export default function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    const match = typeof authHeader === 'string'
        ? authHeader.match(/^Bearer\s+(\S+)$/i)
        : null;

    if (!match) {
        return res.status(401).json({
            message: 'Authentication required.'
        });
    }

    const token = match[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        if (
            !decoded ||
            typeof decoded.id !== 'string' ||
            !/^[a-f0-9]{24}$/i.test(decoded.id)
        ) {
            return res.status(401).json({
                message: 'Invalid authentication token.'
            });
        }

        req.user = decoded;
    } catch {
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }

    next();
}
