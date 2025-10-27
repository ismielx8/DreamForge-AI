'use client'
import React, { use, useState } from 'react'
import LoginForm from './LoginForm'
import { Button } from '../ui/button'
import SignupForm from './SignupForm'
import ResetPasswordForm from './ResetPassword'

const AuthForm = () => {
    const [mode, setMode] = useState('login') // 'login' or 'register'


  return (
    <div className='space-y-6'>
      <div className='flex flex-col space-y-2 text-center'>
        <h1 className='text-2xl font-semibold tracking-tight'>
            {mode === 'reset' ? 'Reset your password' : mode === 'login' ? 'Login to your account' : 'Sign up for an account'}
        </h1>
        <p className='text-sm text-muted-foreground'>
            {mode === 'reset' ? 'Enter your email to reset your password.' : mode === 'login' ? 'Welcome back! Please enter your details.' : 'Create a new account.'}
        </p>
      </div>
      {/* form fields --> login , signup , reset password */}
      {
        mode === 'login' && <>
        <LoginForm />
        <div className='text-center flex justify-between'>
            <Button variant= {'link'} className='p-0' onClick={() => setMode('signup')}>Need an Account?</Button>
            <Button variant= {'link'} className='p-0' onClick={() => setMode('reset')}>Forgot Password?</Button>
            </div>
        </>
      }

      {
        mode === 'signup' && <>
        <SignupForm />
        <div className='text-center'>
            <Button variant= {'link'} className='p-0' onClick={() => setMode('login')}>Already have an Account?</Button>
            </div>
        </>
      }

      {
        mode === 'reset' && <>
        <ResetPasswordForm />
        <div className='text-center'>
            <Button variant= {'link'} className='p-0' onClick={() => setMode('login')}>Back to Login</Button>
            </div>
        </>
      }
    </div>
  )
}

export default AuthForm
