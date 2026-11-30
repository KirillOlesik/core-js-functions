/* *********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                                *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions                     *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures                            *
 *                                                                                             *
 ********************************************************************************************* */

function getCurrentFunctionName() {
  return getCurrentFunctionName.name;
}

function getFunctionBody(func) {
  return func ? func.toString() : '';
}

function getArgumentsCount(funcs) {
  const result = [];

  for (let i = 0; i < funcs.length; i += 1) {
    result[i] = funcs[i].length;
  }

  return result;
}

function getPowerFunction(exponent) {
  return function power(x) {
    return x ** exponent;
  };
}

function getPolynom(...coefficients) {
  if (coefficients.length === 0) {
    return null;
  }

  return function polynom(x) {
    let result = 0;

    for (let i = 0; i < coefficients.length; i += 1) {
      result = result * x + coefficients[i];
    }

    return result;
  };
}

function memoize(func) {
  const cache = new Map();

  return function memoized(...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

function retry(func, attempts) {
  return function retryer(...args) {
    let lastError;

    for (let i = 0; i < attempts; i += 1) {
      try {
        return func.apply(this, args);
      } catch (error) {
        lastError = error;
      }
    }

    throw lastError;
  };
}

function logger(func, logFunc) {
  return function logged(...args) {
    const { name } = func;
    const argsString = args.map((arg) => JSON.stringify(arg)).join(',');
    const message = `${name}(${argsString})`;

    logFunc(`${message} starts`);
    const result = func.apply(this, args);
    logFunc(`${message} ends`);

    return result;
  };
}

function partialUsingArguments(fn, ...args) {
  return function partiallyApplied(...newArgs) {
    return fn.apply(this, args.concat(newArgs));
  };
}

function getIdGeneratorFunction(startFrom) {
  let current = startFrom;

  return function getId() {
    const id = current;
    current += 1;
    return id;
  };
}

module.exports = {
  getCurrentFunctionName,
  getFunctionBody,
  getArgumentsCount,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};
