import SwiftUI
import WebKit

struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        let webView = WKWebView(frame: .zero, configuration: config)
        webView.backgroundColor = .black
        webView.isOpaque = false
        webView.scrollView.backgroundColor = .black
        webView.scrollView.bounces = false

        if let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") {
            let folder = url.deletingLastPathComponent()
            webView.loadFileURL(url, allowingReadAccessTo: folder)
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
