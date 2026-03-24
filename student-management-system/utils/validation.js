// Validate school data
const validateSchoolData = (data) => {
  const errors = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  }

  if (!data.address || typeof data.address !== 'string' || data.address.trim().length === 0) {
    errors.push('Address is required and must be a non-empty string');
  }

  if (data.latitude === undefined || data.latitude === null) {
    errors.push('Latitude is required');
  } else if (isNaN(parseFloat(data.latitude))) {
    errors.push('Latitude must be a valid number');
  } else if (parseFloat(data.latitude) < -90 || parseFloat(data.latitude) > 90) {
    errors.push('Latitude must be between -90 and 90');
  }

  if (data.longitude === undefined || data.longitude === null) {
    errors.push('Longitude is required');
  } else if (isNaN(parseFloat(data.longitude))) {
    errors.push('Longitude must be a valid number');
  } else if (parseFloat(data.longitude) < -180 || parseFloat(data.longitude) > 180) {
    errors.push('Longitude must be between -180 and 180');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validate location parameters
const validateLocationParams = (latitude, longitude) => {
  const errors = [];

  if (latitude === undefined || latitude === null) {
    errors.push('Latitude parameter is required');
  } else if (isNaN(parseFloat(latitude))) {
    errors.push('Latitude must be a valid number');
  } else if (parseFloat(latitude) < -90 || parseFloat(latitude) > 90) {
    errors.push('Latitude must be between -90 and 90');
  }

  if (longitude === undefined || longitude === null) {
    errors.push('Longitude parameter is required');
  } else if (isNaN(parseFloat(longitude))) {
    errors.push('Longitude must be a valid number');
  } else if (parseFloat(longitude) < -180 || parseFloat(longitude) > 180) {
    errors.push('Longitude must be between -180 and 180');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateSchoolData,
  validateLocationParams
};
