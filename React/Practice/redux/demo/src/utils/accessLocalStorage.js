const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const loadData = (key) => {
  const value = JSON.parse(localStorage.getItem(key));
  return value;
};
