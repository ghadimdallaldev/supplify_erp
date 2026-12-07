;({
  metro: typeof __r,
  modules:
    typeof __r !== 'undefined' && __r.getModules
      ? Array.from(__r.getModules().entries())
          .filter(([id, module]) =>
            /tokenStorage|AppProviders|AuthContext|navigationRef/.test(module.verboseName || '')
          )
          .map(([id, module]) => ({ id, name: module.verboseName }))
      : [],
})
