const signInPage = document.getElementById('signInPage');
const signUpPage = document.getElementById('signUpPage');

document.getElementById('goToSignUpFromIn').addEventListener('click', function (e) {
  e.preventDefault();
  signInPage.classList.remove('active');
  signUpPage.classList.add('active');
});

document.getElementById('goToSignInFromUp').addEventListener('click', function (e) {
  e.preventDefault();
  signUpPage.classList.remove('active');
  signInPage.classList.add('active');
});