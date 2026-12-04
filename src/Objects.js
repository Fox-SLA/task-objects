export function personUpdate(data) {
  if (data.gender === 'female') {
    delete data.age;
  } else if (data.gender === 'male' && !Object.prototype.hasOwnProperty.call(data, 'income')) {
    data.income = 100000;
  }
  return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
  const fields = [obj1, obj2, obj3].flatMap((obj) => Object.keys(obj));
  return [...new Set(fields)].sort((a, b) => a.localeCompare(b));
}

function cloneValue(value) {
  if (Array.isArray(value)) {
    return value.map(cloneValue);
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, cloneValue(item)]));
  }
  return value;
}

export function objectClone(obj, count) {
  return Array.from({ length: count }, (_, id) => ({ ...cloneValue(obj), id }));
}
