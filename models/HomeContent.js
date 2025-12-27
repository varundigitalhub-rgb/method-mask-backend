const mongoose = require('mongoose');

const HomeContentSchema = new mongoose.Schema({
  heroTitle: { type: String, default: '' },
  heroSubtitle: { type: String, default: '' },
  heroImage: { type: String, default: '' },
  productCategories: [{
    name: String,
    desc: String,
    img: String
  }],
  clients: [{
    name: String,
    logo: String
  }],
  whyChoose: [{
    icon: String,
    title: String,
    desc: String
  }],
  certificates: [{
    title: String,
    img: String
  }],
  videoUrl: { type: String, default: '' },
  contactCta: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HomeContent', HomeContentSchema);
