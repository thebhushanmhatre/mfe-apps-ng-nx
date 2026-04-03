# MfeApps

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

✨ Your new, shiny [Nx workspace](https://nx.dev) is ready ✨.

[Learn more about this workspace setup and its capabilities](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or run `npx nx graph` to visually explore what was created. Now, let's get you up to speed!

## Run tasks

To run tasks with Nx use:

```sh
npx nx <target> <project-name>
```

For example:

```sh
npx nx build myproject
```

These targets are either [inferred automatically](https://nx.dev/concepts/inferred-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or defined in the `project.json` or `package.json` files.

[More about running tasks in the docs &raquo;](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Add new projects

While you could add new projects to your workspace manually, you might want to leverage [Nx plugins](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) and their [code generation](https://nx.dev/features/generate-code?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) feature.

To install a new plugin you can use the `nx add` command. Here's an example of adding the React plugin:

```sh
npx nx add @nx/react
```

Use the plugin's generator to create new projects. For example, to create a new React app or library:

```sh
# Generate an app
npx nx g @nx/react:app demo

# Generate a library
npx nx g @nx/react:lib some-lib
```

You can use `npx nx list` to get a list of installed plugins. Then, run `npx nx list <plugin-name>` to learn about more specific capabilities of a particular plugin. Alternatively, [install Nx Console](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) to browse plugins and generators in your IDE.

[Learn more about Nx plugins &raquo;](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) | [Browse the plugin registry &raquo;](https://nx.dev/plugin-registry?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:

- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

# Steps/Logs that I took to build this App (with the help of Gemini)

> $ npx create-nx-workspace@latest mfe-apps --preset=apps --nxCloud=skip

```

NX Let's create a new workspace [https://nx.dev/getting-started/intro]

NX Creating your v22.3.3 workspace.

√ Installing dependencies with npm
√ Successfully created the workspace: mfe-apps

```

> $ cd mfe-apps/

> $ npm i @nx/angular --save-dev

```

npm warn deprecated keygrip@1.1.0: Package no longer supported. Contact Support at https://www.npmjs.com/support for more info.
npm warn deprecated whatwg-encoding@2.0.0: Use @exodus/bytes instead for a more spec-conformant and faster implementation

added 695 packages, and audited 997 packages in 2m

183 packages are looking for funding
run `npm fund` for details

found 0 vulnerabilities

```

> $ npx nx g @nx/angular:host

```

NX Generating @nx/angular:host

√ Which directory do you want to create the application in? · apps/shell
√ Which stylesheet format would you like to use? · css
√ Which unit test runner would you like to use? · none
√ Which E2E test runner would you like to use? · none
Fetching prettier...
CREATE tsconfig.base.json
CREATE .prettierrc
CREATE .prettierignore
UPDATE .vscode/extensions.json
UPDATE package.json
UPDATE .gitignore
UPDATE nx.json
CREATE apps/shell/project.json
CREATE apps/shell/public/favicon.ico
CREATE apps/shell/src/index.html
CREATE apps/shell/src/styles.css
CREATE apps/shell/tsconfig.app.json
CREATE apps/shell/tsconfig.json
CREATE apps/shell/src/app/app.config.ts
CREATE apps/shell/src/app/app.routes.ts
CREATE apps/shell/src/app/app.html
CREATE apps/shell/src/app/app.spec.ts
CREATE apps/shell/src/app/app.ts
CREATE apps/shell/src/app/app.css
CREATE apps/shell/src/main.ts
CREATE apps/shell/src/app/nx-welcome.ts
CREATE eslint.config.mjs
CREATE apps/shell/eslint.config.mjs
CREATE apps/shell/module-federation.config.ts
CREATE apps/shell/webpack.config.ts
CREATE apps/shell/webpack.prod.config.ts
CREATE apps/shell/src/bootstrap.ts
npm warn ERESOLVE overriding peer dependency

added 406 packages, removed 3 packages, changed 5 packages, and audited 1400 packages in 56s

240 packages are looking for funding
run `npm fund` for details

3 low severity vulnerabilities

To address all issues (including breaking changes), run:
npm audit fix --force

Run `npm audit` for details.

NX 👀 View Details of shell

Run "nx show project shell" to view details about this project.

```

> $ npx nx g @nx/angular:remote --name=dashboard --host=shell

```

NX Generating @nx/angular:remote

√ Which directory do you want to create the application in? · apps/dashboard
√ Which stylesheet format would you like to use? · css
√ Which unit test runner would you like to use? · none
√ Which E2E test runner would you like to use? · none
CREATE apps/dashboard/project.json
CREATE apps/dashboard/public/favicon.ico
CREATE apps/dashboard/src/index.html
CREATE apps/dashboard/src/styles.css
CREATE apps/dashboard/tsconfig.app.json
CREATE apps/dashboard/tsconfig.json
CREATE apps/dashboard/src/app/app.config.ts
CREATE apps/dashboard/src/app/app.routes.ts
CREATE apps/dashboard/src/main.ts
CREATE apps/dashboard/eslint.config.mjs
UPDATE apps/shell/module-federation.config.ts
UPDATE apps/shell/src/app/app.routes.ts
UPDATE apps/shell/src/app/app.html
CREATE apps/dashboard/src/app/remote-entry/entry.routes.ts
CREATE apps/dashboard/src/app/remote-entry/entry.ts
CREATE apps/dashboard/src/app/remote-entry/nx-welcome.ts
UPDATE tsconfig.base.json
CREATE apps/dashboard/module-federation.config.ts
CREATE apps/dashboard/webpack.config.ts
CREATE apps/dashboard/webpack.prod.config.ts
CREATE apps/dashboard/src/bootstrap.ts

NX 👀 View Details of dashboard

Run "nx show project dashboard" to view details about this project.
```

> $ npx nx serve shell

```
> nx run shell:serve:development

NX Starting module federation dev-server for shell with 1 remotes
NX Building 1 static remotes...
NX Built 1 static remotes
NX Starting static remotes proxies...
NX Static remotes proxies started successfully
NX All remotes started, server ready at http://localhost:4200

- Generating browser application bundles (phase: setup)...
  TypeScript compiler options "target" and "useDefineForClassFields" are set to "ES2022" and "false" respectively by the Angular CLI. To control ECMA version and features use the Browsersl
  ist configuration. For more information, see https://angular.dev/tools/cli/build#configuring-browser-compatibility
  NOTE: You can set the "target" to "ES2022" in the project's tsconfig to remove this warning.
  Starting up http-server, serving dist/apps

http-server version: 14.1.1

http-server settings:
CORS: true
Cache: -1 seconds
Connection Timeout: 120 seconds
Directory Listings: visible
AutoIndex: visible
Serve GZIP Files: false
Serve Brotli Files: false
Default File Extension: none

Available on:
http://localhost:4202
Hit CTRL-C to stop the server
Could not find a version for "@angular/animations" in the root "package.json" when collecting shared packages for the Module Federation setup. The package will not be shared.

Initial chunk files | Names | Raw size
styles.css, styles.js | styles | 359.30 kB |
main.js | main | 240.44 kB |
vendor.js | vendor | 123.95 kB |

                                                                                                        | Initial total | 723.68 kB

Lazy chunk files | Names | Raw size
node_modules_angular_core_fesm2022_core_mjs.js | - | 1.23 MB |
default-node_modules_angular_router_fesm2022_router_mjs.js | - | 304.50 kB |
default-node_modules_angular_common_fesm2022_common_mjs.js | - | 212.34 kB |
default-node_modules_angular_common_fesm2022_http_mjs.js | - | 104.88 kB |
default-node_modules_angular_platform-browser_fesm2022_platform-browser_mjs.js | - | 71.73 kB |
default-node_modules_rxjs_dist_esm_internal_observable_of_js-node_modules_rxjs_dist_esm_inter-d7ec9d.js | - | 69.79 kB |
default-node_modules_rxjs_dist_esm_internal_Observable_js.js | - | 26.43 kB |
default-node_modules_angular_core_fesm2022\_\_linked_signal-chunk_mjs-node_modules_angular_core-2bedd5.js | - | 21.14 kB |
common.js | common | 15.31 kB |
apps_shell_src_bootstrap_ts.js | bootstrap | 6.79 kB |

√ Browser application bundle generation complete.

Build at: 2026-01-16T18:36:58.518Z - Hash: c4d43f14f608709e - Time: 1804ms

** Angular Live Development Server is listening on localhost:4200, open your browser on http://localhost:4200/ **

√ Compiled successfully.
```

### Building Form

> $ cd apps/shell/src/app

> $ npx nx g @nx/angular:component register-form/register-form

Note: You have add registerForm component in app routes (apps\shell\src\app\app.routes.ts) to enable new route

### Building a counter app - Increment, Reset, Decrement

> $ cd apps/dashboard/src/app

> $ npx nx g @nx/angular:component counter-app/counter-app

```
NX  Generating @nx/angular:component

CREATE apps/dashboard/src/app/counter-app/counter-app.spec.ts
CREATE apps/dashboard/src/app/counter-app/counter-app.ts
CREATE apps/dashboard/src/app/counter-app/counter-app.css
CREATE apps/dashboard/src/app/counter-app/counter-app.html
UPDATE nx.json
```

cd apps/shell/src/app

> npx nx g @nx/angular:component transfer-list/transfer-list

NX Generating @nx/angular:component

CREATE apps/shell/src/app/transfer-list/transfer-list.spec.ts
CREATE apps/shell/src/app/transfer-list/transfer-list.ts  
CREATE apps/shell/src/app/transfer-list/transfer-list.css
CREATE apps/shell/src/app/transfer-list/transfer-list.html
