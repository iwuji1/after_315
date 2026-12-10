export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".DS_Store","data/boroughs.json","data/england.json","scenes/11.jpg","scenes/15.jpg","scenes/18.jpg","scenes/26.jpg","scenes/4.jpg","scenes/6.jpg"]),
	mimeTypes: {".json":"application/json",".jpg":"image/jpeg"},
	_: {
		client: {start:"_app/immutable/entry/start.CSzD3J9H.js",app:"_app/immutable/entry/app.lD_04qsK.js",imports:["_app/immutable/entry/start.CSzD3J9H.js","_app/immutable/chunks/CSLnoxtP.js","_app/immutable/chunks/BuZndx4L.js","_app/immutable/chunks/DijalamU.js","_app/immutable/entry/app.lD_04qsK.js","_app/immutable/chunks/CSLnoxtP.js","_app/immutable/chunks/DijalamU.js","_app/immutable/chunks/D2AfDzms.js","_app/immutable/chunks/CV_oqShJ.js","_app/immutable/chunks/iaXFGhIU.js","_app/immutable/chunks/IQRdY854.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
