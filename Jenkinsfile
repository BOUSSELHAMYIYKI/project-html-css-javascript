pipeline {
    agent any

    environment {
        PROJECT_NAME = "html-css-javascript"
    }

    stages {
        stage('Checkout') {
            steps {
                echo "Cloning GitHub repository..."
                // Remplace l'URL par ton dépôt GitHub
                git branch: 'main',  url: 'git@github.com:BOUSSELHAMYIYKI/project-html-css-javascript.git'
            }
        }

        stage('Build / Prepare') {
            steps {
                echo "No build needed for plain HTML/CSS/JS"
                // Si tu as npm, tu peux décommenter ces lignes :
                // sh 'npm install'
                // sh 'npm run build'
            }
        }

        stage('Archive') {
            steps {
                echo "Archiving project files..."
                archiveArtifacts artifacts: '**/*', fingerprint: true
            }
        }

        stage('Deploy') {
            steps {
                echo "Deploy stage (optional)"
                // Exemple de déploiement : copier sur serveur distant
                // sh 'scp -r * user@server:/var/www/html/'
            }
        }
    }

    post {
        success {
            echo "Pipeline finished successfully!"
        }
        failure {
            echo "Pipeline failed!"
        }
    }
}
