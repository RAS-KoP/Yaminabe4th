ServerEvents.recipes(event => {
  //レシピIDでピンポイントに削除：特定の1レシピだけ消す
  event.remove({ id: 'invmod:rift_flux_to_diamond' })
  event.remove({ id: 'invmod:rift_flux_to_redstone' })
  event.remove({ id: 'invmod:rift_flux_to_gunpowder' })

})