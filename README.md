# threeSam Studio

Use Node 24 and Yarn Classic. Run `yarn install --frozen-lockfile`, then
`yarn build`. The build checks the public files for Netlify build hooks.

Publish documents in Sanity. Use a reviewed merge to `main` or the Netlify
dashboard to deploy this editor. Keep build credentials out of browser
code. Both hooks previously embedded here need rotation by the owners of
the linked sites. Verify those targets before changing anything.

Sanity 2.36.2 places provider buttons directly inside a list. Before bundling,
`fix-login-markup.cjs` changes only that container to a div in the installed
package. Check the provider markup and retire the patch when upgrading.
