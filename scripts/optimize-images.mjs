import { mkdir, stat } from 'node:fs/promises'
import sharp from 'sharp'

const MAX_BYTES = 200 * 1024
const OUT_DIR = 'public/images'

const jobs = [
  { input: 'Portrait/portrait.png', output: 'portrait.webp', width: 800 },
  { input: 'Gallary/Media.jpg', output: 'gallery-mountains.webp', width: 1000 },
  { input: 'Gallary/shared image (1).jpg', output: 'gallery-trees.webp', width: 1000 },
  { input: 'Gallary/shared image (2).jpg', output: 'gallery-smile.webp', width: 1000 },
]

await mkdir(OUT_DIR, { recursive: true })

for (const job of jobs) {
  const out = `${OUT_DIR}/${job.output}`
  let quality = 80
  for (;;) {
    // rotate() applies EXIF orientation before sharp drops all metadata on output
    await sharp(job.input)
      .rotate()
      .resize({ width: job.width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(out)
    const { size } = await stat(out)
    if (size <= MAX_BYTES || quality <= 50) break
    quality -= 10
  }
  const meta = await sharp(out).metadata()
  const { size } = await stat(out)
  console.log(
    `${job.output}: ${meta.width}x${meta.height}, ${Math.round(size / 1024)} KB, quality ${quality}, ` +
      `exif: ${meta.exif ? 'PRESENT' : 'none'}`,
  )
}
