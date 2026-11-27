import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import config from './config.js';
import userModel from '../models/user.model.js';


export function configurePassport(): boolean {
    const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL } = config

    if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_CALLBACK_URL) {
        console.warn('Google sign-in is disabled: set OAuth Credentials')

        return false
    }

    passport.use(new GoogleStrategy({
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL
    },
    async (_accessToken, _refreshToken, profile, done) => {
        try{
            const email = profile.emails?.[0]?.value?.toLowerCase()
            const flag = (profile._json as { email_verified?: boolean | string }).email_verified
            const emailVerified = flag === true || flag === 'true'

            let user = await userModel.findOne({ googleId: profile.id })

            if(!user) {
                if(!email || !emailVerified) {
                    return done(null, false)
                }

                user = await userModel.findOne({ email })

                if(user) {
                    user.googleId = profile.id
                    await user.save()
                }
                else{
                    user = await userModel.create({
                        email,
                        googleId: profile.id,
                        fullName: profile.displayName || email.split('@')[0] || 'CyberDome user'
                    })
                }
            }

            return done(null, user as unknown as Express.User)
        }
        catch(error){
            return done(error as Error)
        }
    }))

    return true
}
