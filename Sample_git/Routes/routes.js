import express from 'express'
import { findprofile } from '../controller/findgit.js';

const router = express.Router()

router.get("/find/:username",findprofile)

export default router;