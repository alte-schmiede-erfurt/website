/* Photo viewer based on PhotoSwipe 4 (https://photoswipe.com) */
(function () {
  var gallery = document.querySelector('.gallery');
  var links = Array.prototype.slice.call(gallery.querySelectorAll('a'));

  function parseSize(value) {
    var parts = value.split('x');
    return { w: Number(parts[0]), h: Number(parts[1]) };
  }

  function createItem(link) {
    var original = parseSize(link.dataset.size);
    var medium = parseSize(link.dataset.medSize);
    original.src = link.getAttribute('href');
    medium.src = link.dataset.med;
    return {
      element: link,
      original: original,
      medium: medium,
      msrc: link.querySelector('img').getAttribute('src'),
      src: medium.src,
      w: medium.w,
      h: medium.h
    };
  }

  function open(index, fromUrl) {
    var items = links.map(createItem);
    var useOriginal = false;

    var options = {
      index: index,
      galleryUID: 1,
      shareEl: false,
      captionEl: false,
      // start of the zoom animation: the thumbnail, which is cropped with "object-fit: cover"
      getThumbBoundsFn: function (i) {
        var rect = items[i].element.getBoundingClientRect();
        var scale = Math.max(rect.width / items[i].w, rect.height / items[i].h);
        return {
          x: rect.left - (items[i].w * scale - rect.width) / 2,
          y: rect.top + window.pageYOffset - (items[i].h * scale - rect.height) / 2,
          w: items[i].w * scale
        };
      }
    };
    if (fromUrl) {
      options.showAnimationDuration = 0;
    }

    var viewer = new PhotoSwipe(document.querySelector('.pswp'), PhotoSwipeUI_Default, items, options);

    // load the full resolution only on screens that are big enough to show it
    viewer.listen('beforeResize', function () {
      var pixels = viewer.viewportSize.x * Math.min(window.devicePixelRatio || 1, 2.5);
      var needsOriginal = pixels > 1620;
      if (needsOriginal !== useOriginal) {
        useOriginal = needsOriginal;
        viewer.invalidateCurrItems();
      }
    });
    viewer.listen('gettingData', function (i, item) {
      var image = useOriginal ? item.original : item.medium;
      item.src = image.src;
      item.w = image.w;
      item.h = image.h;
    });

    viewer.init();
  }

  links.forEach(function (link, index) {
    link.addEventListener('click', function (event) {
      // keep "open in new tab" working
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      open(index, false);
    });
  });

  // open a photo directly from a shared link such as "#&gid=1&pid=3"
  var match = window.location.hash.match(/&gid=1&pid=(\d+)/);
  if (match && links[match[1] - 1]) {
    open(match[1] - 1, true);
  }
})();
