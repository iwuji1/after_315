export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".DS_Store","data/boroughs.json","data/england.json","scenes/11.jpg","scenes/15.jpg","scenes/18.jpg","scenes/26.jpg","scenes/3.gif","scenes/4.jpg","scenes/6.jpg","scenes/club-closed.png","scenes/future-pathways.png","scenes/meet-cam.gif","scenes/three-pathways.gif"]),
	mimeTypes: {".json":"application/json",".jpg":"image/jpeg",".gif":"image/gif",".png":"image/png"},
	_: {
		client: {start:"_app/immutable/entry/start.Cfe3w6bn.js",app:"_app/immutable/entry/app.VOlwRXc_.js",imports:["_app/immutable/entry/start.Cfe3w6bn.js","_app/immutable/chunks/CSLnoxtP.js","_app/immutable/chunks/CJHOC_hV.js","_app/immutable/chunks/DijalamU.js","_app/immutable/entry/app.VOlwRXc_.js","_app/immutable/chunks/CSLnoxtP.js","_app/immutable/chunks/DijalamU.js","_app/immutable/chunks/D2AfDzms.js","_app/immutable/chunks/CV_oqShJ.js","_app/immutable/chunks/iaXFGhIU.js","_app/immutable/chunks/IQRdY854.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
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
