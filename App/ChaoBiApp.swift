import SwiftUI

@main
struct ChaoBiApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .preferredColorScheme(.dark)
                .ignoresSafeArea()
        }
    }
}

struct ContentView: View {
    var body: some View {
        WebView()
            .background(Color.black)
            .ignoresSafeArea()
    }
}
