import AxiosInstance from "./axiosInstance";

export const getBooks = async () => {
  const res = await AxiosInstance.get("/books/");
  return res.data;
};

export const createBook = async (book) => {
  const res = await AxiosInstance.post("/books/", book);
  return res.data;
};

export const updateBook = async (id, book) => {
  const res = await AxiosInstance.put(`/books/${id}`, book);
  return res.data;
};

export const deleteBook = async (id) => {
  await AxiosInstance.delete(`/books/${id}`);
};
