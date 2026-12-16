export const everydaySrc = "/images/hero/everyday.png?v=v7d";
export const skiSrc = "/images/hero/ski.png?v=v7d";

export function decodeHeroImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    const finish = () => resolve();
    image.onload = () => {
      if (typeof image.decode === "function") {
        image.decode().then(finish).catch(finish);
        return;
      }
      finish();
    };
    image.onerror = finish;
    image.src = src;
  });
}
