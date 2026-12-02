import jwt from 'jsonwebtoken';

export default function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Authentication required.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        req.user = decoded;
        next();

    } catch (error) {
        console.log('JWT verification error:', error.message);
        
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
}