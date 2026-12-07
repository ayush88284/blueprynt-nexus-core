# BluePrynt video studio

Source for the brand films shown on the website. Each folder is a
[HyperFrames](https://hyperframes.heygen.com) project: one `index.html` that
renders to a 1080×1920, 10-second MP4.

| Folder             | Film                                 |
| ------------------ | ------------------------------------ |
| `runwal`           | Luxury residences launch             |
| `suraj-developers` | Blueprint-to-building brand film     |
| `salaryse`         | Credit card benefits spot            |
| `bereal`           | "Time to BeReal" notification moment |
| `myntra`           | Fashion sale drop                    |
| `influencer`       | Creator collab overlay pack          |

## Edit and re-publish

```bash
cd video-studio/runwal
npx hyperframes@0.10.20 preview          # edit in the browser
npx hyperframes@0.10.20 check            # lint + layout checks
npx hyperframes@0.10.20 render -o renders/runwal.mp4
../publish.sh runwal 8.5                 # 720p web copy + poster → public/videos/
```

`publish.sh <slug> <poster-seconds>` writes `public/videos/<slug>.mp4` and
`<slug>.jpg`, which the site picks up automatically (see `src/data/site.ts`).

These are concept creatives: discounts, prices and handles are
illustrative. Review copy with each brand before using it publicly.
