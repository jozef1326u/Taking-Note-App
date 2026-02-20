
import express from 'express'
const router = express.Router()

import { getNotes, getSingleNote, createNote, deleteNote, updateNote } from '../controllers/notes.controller.js'



router.get('/', getNotes)
router.get('/:id', getSingleNote)
router.post('/', createNote)
router.put('/:id', updateNote)
router.delete('/:id', deleteNote)


// module.exports = router
// export { router as notesRouter };
export default router