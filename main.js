let currentObserver = null;

const createSignal = (initValue) => {
  let subscribers = new Set();

  let value = initValue;

  const read = () => {
    if (currentObserver) {
      subscribers.add(currentObserver);
    }

    return value;
  };

  const write = (newValue) => {
    if (newValue === value) return;
    value = newValue;

    subscribers.forEach((subscriber) => {
      subscriber.execute();
    });
  };

  return [read, write];
};

const createEffect = (fn) => {
  const effect = {
    execute() {
      currentObserver = effect;
      fn();
      currentObserver = null;
    },
  };

  effect.execute();
  return effect;
};

const computed = (fn) => {
  const [value, setValue] = createSignal(undefined);

  createEffect(() => {
    const newValue = fn();
    setValue(newValue);
  });

  return value;
};

const [count, setCount] = createSignal(0);

const double = computed(() => {
  return count() * 2;
});

createEffect(() => {
  console.log("Effect", count(), double());
});

setTimeout(() => {
  setCount(5);
}, 5000);
