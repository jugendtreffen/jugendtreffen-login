import { Route, Router, Set } from '@redwoodjs/router'

import { useAuth } from 'src/auth'
import GlobalLayout from 'src/layouts/GlobalLayout'
import NavbarLayout from 'src/layouts/NavbarLayout'
import ImprintPage from 'src/pages/ImprintPage/ImprintPage'
import PasswordResetPage from 'src/pages/PasswordResetPage/PasswordResetPage'
import PasswordResetRequestPage from 'src/pages/PasswordResetRequestPage/PasswordResetRequestPage'
import PrivacyPolicyPage from 'src/pages/PrivacyPolicyPage/PrivacyPolicyPage'
import TestimonySubmissionPage from 'src/pages/TestimonySubmissionPage/TestimonySubmissionPage'
import VerifySignupPage from 'src/pages/VerifySignupPage/VerifySignupPage'

const Routes = () => {
  return (
    <Router useAuth={useAuth}>
      <Set wrap={GlobalLayout}>
        <Route path="/" page={HomePage} name="home" prerender />
        <Route path="/verify" page={VerifySignupPage} name="confirmSignup" />
        <Set wrap={NavbarLayout}>
          <Route path="/login" page={LoginPage} name="login" />
          <Route path="/passwort-vergessen" page={PasswordResetRequestPage} name="passwordResetRequest" />
          <Route path="/passwort-zuruecksetzen" page={PasswordResetPage} name="passwordReset" />
          <Route path="/signup" page={SignupPage} name="signup" />
          <Route path="/register" page={EventRegistrationPage} name="eventRegistration" />
          <Route path={'/register-success/{id}'} page={RegistrationSuccessPage} name={'registrationSuccess'} />
          <Route path="/zeugnis-einreichen" page={TestimonySubmissionPage} name="testimonySubmission" />
          <Route path="/livestreams" page={LivestreamPage} name="livestreams" />
          <Route path="/fotos" page={FotoPage} name="fotos" />
          <Route path="/impressum" page={ImprintPage} name="imprint" prerender />
          <Route path="/datenschutz" page={PrivacyPolicyPage} name="privacyPolicy" prerender />
        </Set>
      </Set>
      <Route notfound page={NotFoundPage} prerender />
    </Router>
  )
}

export default Routes
