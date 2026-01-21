export default async function slurpReadStream(
  stream: AsyncIterable<Buffer>,
): Promise<Buffer> {
  return Buffer.concat(await Array.fromAsync<Buffer>(stream));
}
