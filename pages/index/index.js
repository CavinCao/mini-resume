// index.js
const resumeData = require('../../config.js');

Page({
  data: {
    ...resumeData,
    showQR: false,
    navBarHeight: 0,
    menuButtonTop: 0,
    menuButtonHeight: 0
  },
  
  // Event handler for sharing
  onShareAppMessage() {
    return {
      title: `${this.data.userInfo.name}的简历`,
      path: '/pages/index/index'
    }
  },

  copyInfo(e) {
    const text = e.currentTarget.dataset.text;
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({
          title: '已复制',
          icon: 'success'
        });
      }
    });
  },

  showWechatQR() {
    this.setData({
      showQR: true
    });
  },

  hideWechatQR() {
    this.setData({
      showQR: false
    });
  },

  callPhone() {
    wx.makePhoneCall({
      phoneNumber: this.data.userInfo.phone
    });
  },

  onLoad() {
    // Calculate Navigation Bar Height
    const sysInfo = wx.getSystemInfoSync();
    const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
    
    // Height = (Capsule Top - Status Bar Height) * 2 + Capsule Height + Status Bar Height
    const navBarHeight = (menuButtonInfo.top - sysInfo.statusBarHeight) * 2 + menuButtonInfo.height + sysInfo.statusBarHeight;

    this.setData({
      navBarHeight: navBarHeight,
      menuButtonTop: menuButtonInfo.top,
      menuButtonHeight: menuButtonInfo.height
    });
  }
})
