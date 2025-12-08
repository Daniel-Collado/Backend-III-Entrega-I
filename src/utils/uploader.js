import __dirname from "./index.js";
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        // Subida de imagen de mascotas (/pets/withimage)
        if (req.baseUrl.includes("/pets")) {
            cb(null, path.join(__dirname, "../public/pets"));
        }

        // Subida de documentos (/users/:uid/documents)
        else if (req.baseUrl.includes("/users")) {
            cb(null, path.join(__dirname, "../public/documents"));
        }

        else {
            cb(new Error("Ruta no soportada"), null);
        }
    },

    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.originalname}`)
    }
})

const uploader = multer({storage})

export default uploader;