Page({
  data: {
    scanResult: ''
  },

  handleScan() {
    wx.scanCode({
      onlyFromCamera: false,
      scanType: ['qrCode', 'barCode'],
      success: (res) => {
        this.setData({
          scanResult: res.result || '扫码成功，但未返回内容'
        });
      },
      fail: (err) => {
        if (err.errMsg && err.errMsg.includes('cancel')) {
          return;
        }
        wx.showToast({
          title: '扫码失败',
          icon: 'none'
        });
      }
    });
  }
});
