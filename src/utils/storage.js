export function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser'));
}

export function logoutUser() {
  localStorage.removeItem('currentUser');
}