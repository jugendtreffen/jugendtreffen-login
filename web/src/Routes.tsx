import { Route, Router, Set } from '@redwoodjs/router'

import { useAuth } from 'src/auth'
import GlobalLayout from 'src/layouts/GlobalLayout'
import NavbarLayout from 'src/layouts/NavbarLayout'
import VerifySignupPage from "@/pages/VerifySignupPage/VerifySignupPage";
import PrivacyPolicyPage from 'src/pages/PrivacyPolicyPage/PrivacyPolicyPage'

const Routes = () => {
  return (
    <Router useAuth={useAuth}>
      <Set wrap={GlobalLayout}>
        <Route path="/" page={HomePage} name="home" />
        <Route path="/verify" page={VerifySignupPage} name="confirmSignup" />
        <Set wrap={NavbarLayout}>
          <Route path="/login" page={LoginPage} name="login" />
          <Route path="/signup" page={SignupPage} name="signup" />
          <Route path="/register" page={EventRegistrationPage} name="eventRegistration" />
          <Route path={"/register-success/{id}"} page={RegistrationSuccessPage} name={"registrationSuccess"} />
          <Route path="/datenschutz" page={PrivacyPolicyPage} name="privacyPolicy" />
        </Set>
      </Set>
      <Route notfound page={NotFoundPage} prerender />
    </Router>
  )
}

export default Routes
