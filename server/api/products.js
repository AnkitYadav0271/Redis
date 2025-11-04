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
