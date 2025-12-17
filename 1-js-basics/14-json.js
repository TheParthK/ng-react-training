let album = {
    singer: "Drake",
    song: "Fair Trade",
    year: 2023,
    copyright: {
        company: "OVO",
        country: "Canada"
    }
}


// let remix = { ...album } // shallow copy

let remix = {
    ...album,
    copyright: { ...album.copyright }
}

remix.song = "Fair Trade Remix"
remix.singer = "Skrillex"
remix.year = 2025
remix.copyright.company = "Atlantic Records"
remix.copyright.country = "USA"
console.log(album);
console.log();
console.log(remix);