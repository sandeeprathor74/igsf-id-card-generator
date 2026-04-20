// Format Aadhaar: XXXX-XXXX-XXXX
export const formatAadhaar = (value) => {
  if (!value) return value;
  const cleaned = ('' + value).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{0,4})(\d{0,4})(\d{0,4})$/);
  if (match) {
    return !match[2] ? match[1] : `${match[1]}-${match[2]}${match[3] ? `-${match[3]}` : ''}`;
  }
  return value;
};

// Format DOB: DD/MM/YYYY
export const formatDOB = (value) => {
  if (!value) return value;
  const cleaned = ('' + value).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{0,2})(\d{0,2})(\d{0,4})$/);
  if (match) {
    return !match[2] ? match[1] : `${match[1]}/${match[2]}${match[3] ? `/${match[3]}` : ''}`;
  }
  return value;
};

// Calculate Age and return Category
export const getDOBCategory = (dobString) => {
  if (!dobString || dobString.length !== 10) return '';
  
  const [day, month, year] = dobString.split('/');
  if (!day || !month || !year || year.length !== 4) return '';

  const dob = new Date(`${year}-${month}-${day}`);
  const today = new Date(); // Or specific cutoff date for the tournament if required. Using current date for now.
  
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  if (age < 14) return 'UNDER 14';
  if (age >= 14 && age < 17) return 'UNDER 17';
  if (age >= 17 && age < 19) return 'UNDER 19';
  if (age >= 19 && age < 21) return 'UNDER 21';
  return 'SENIOR';
};
