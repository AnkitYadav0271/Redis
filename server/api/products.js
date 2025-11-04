export const getProductsPromise = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        product: {
          name: "Iphone 17 Pro",
          category: ["Electronic", "Smart Phone"],
          price: 4500,
        },
      });
    }, 2000);
  });
};


export const getProductDetails = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        product: {
          id:id,
          category: ["Electronic", "Smart Phone"],
          price: (Math.random() * id * 4500 * 100),
        },
      });
    }, 2000);
  });
};
