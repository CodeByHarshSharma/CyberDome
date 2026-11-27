import { Router } from 'express';
import passport from 'passport';
import { configurePassport } from '../config/passport.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateLoginUser, validateRegisterUser } from '../validators/auth.validator.js';
import { googleCallback, login, logout, me, register } from '../controllers/auth.controller.js';

const router = Router()
const googleReady = configurePassport()

router.post('/register', validateRegisterUser, register)

router.post('/login', validateLoginUser, login)

router.post('/logout', logout)

router.get('/me', requireAuth, me)

if(googleReady){
    router.get('/google', passport.authenticate('google', {
        scope: ['profile', 'email'],
        session: false
    }))

    router.get('/google/callback', passport.authenticate('google', {
        session: false,
        failureRedirect: '/login?error=google',
    }), googleCallback)
}
else{
    router.get('/google', (_req, res) => res.redirect('/login?error=google_unavailable'))
}

export default router