namespace SpriteKind {
    export const gui = SpriteKind.create()
}
tiles.setCurrentTilemap(tilemap`level1`)
let mySprite = sprites.create(img`
    e e e e e e e e e e e e e e e e 
    e f f d d d d d d d d d d d b e 
    e f d f d f f f f d d d d b d e 
    e f f d d d d d d d e d b d d e 
    e f d f d f f f f d d e d d d e 
    e f f d d d d d d d e d e d d e 
    e d d d d d d d d d d d d d d e 
    e d f d d f f f f d 9 8 d d d e 
    e f d f d d d d d d d 9 8 d d e 
    e f f f d f f f f d d a a d d e 
    e f d f d d d d d d a 8 d d d e 
    e e e e e e e e e e e e e e e e 
    . . . . . . e e e . . . . . . . 
    . . . . . . e e e . . . . . . . 
    . . . . . . e e e . . . . . . . 
    . . . . . . e e e . . . . . . . 
    `, SpriteKind.gui)
mySprite.setStayInScreen(true)
mySprite.setScale(1, ScaleAnchor.TopRight)
