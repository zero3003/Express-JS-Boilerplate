import multer from 'multer';
import path from 'path';
import { getUserData } from '../utils/jwt.utils';

// Set up multer storage
const storage = multer.diskStorage({
    destination: 'uploads/profile',
    filename: (req, file, cb) => {
        const userData = getUserData(req);
        const uniqueName = `${userData.id}_${Date.now()}_${file.originalname}`;
        cb(null, uniqueName);
    },
});

const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    console.log('tes');
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPEG and PNG files are allowed!'));
    }
};

export const uploadProfilePhoto = multer({
    storage, fileFilter, limits: {
        fileSize: 2 * 1024 * 1024, // 2MB in bytes
    },
});
