ServerEvents.recipes(event => {
    event.shaped(
        'minecraft:diamond', // 出力
        [
        'DDD',
        'D D',
        'DDD'
        ],
        {
        // キーの定義
        'D': 'invmod:rift_flux' 
        }
    )

    event.shaped(
        Item.of('minecraft:redstone', 12), // 出力
        [
        '   ',
        'D D',
        '   '
        ],
        {
        // キーの定義
        'D': 'invmod:rift_flux' 
        }
    )

    event.shaped(
        Item.of('minecraft:gunpowder', 16), // 出力
        [
        '   ',
        'DDD',
        '   '
        ],
        {
        // キーの定義
        'D': 'invmod:rift_flux' 
        }
    )


    event.shaped(
        Item.of('firstaid:bandage', 8), // 出力
        [
        'D D',
        '   ',
        'D D'
        ],
        {
        // キーの定義
        'D': 'invmod:rift_flux' 
        }
    )

    event.shaped(
        Item.of('firstaid:plaster', 8), // 出力
        [
        'D  ',
        '   ',
        '  D'
        ],
        {
        // キーの定義
        'D': 'invmod:rift_flux' 
        }
    )
});