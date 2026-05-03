export async function fakeResolve<T>(data: T): Promise<T> {
  return await new Promise((resolve) => {
    return setTimeout(() => resolve(data), 1000);
  });
}
